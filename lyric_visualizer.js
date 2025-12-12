document.addEventListener('DOMContentLoaded', () => {
    const songData = {
        title: "Yesterday by Beatles",
        tempo: 96,
        timeSignature: "4/4",
        beatsPerMeasure: 4,
        totalMeasures: 4, // For this example visualization
        lyrics: [
            { text: "Yesterday", measure: 1, start: 1, end: 1.9, line: 1 },
            { text: "All my troubles seemed so", measure: 2, start: 2, end: 3.8, line: 2 },
            { text: "far away", measure: 1, start: 1, end: 1.8, line: 3 },
            { text: "Now it looks as though they're", measure: 2, start: 2, end: 3.5, line: 4 },
            { text: "here to stay", measure: 1, start: 1, end: 1.9, line: 5 },
            { text: "Oh,", measure: 3, start: 3.9, end: 4.2, line: 5 },
            { text: "i believe", measure: 2, start: 2, end: 2.8, line: 6 },
            { text: "in", measure: 4, start: 4.5, end: 4.8, line: 6 },
            { text: "yesterday", measure: 1, start: 1, end: 2.5, line: 7 },
            { text: "Suddenly", measure: 1, start: 1, end: 1.9, line: 8 },
            { text: "I'm not half the man", measure: 2, start: 2.2, end: 3.6, line: 9 },
            { text: "I", measure: 4, start: 4.2, end: 4.3, line: 9 },
            { text: "used to be", measure: 1, start: 1, end: 1.8, line: 10 },
            { text: "There's a shadow hangin'", measure: 2, start: 2.2, end: 3.8, line: 11 },
            { text: "over me", measure: 1, start: 1, end: 1.7, line: 12 },
            { text: "Oh,", measure: 3, start: 3.9, end: 4.2, line: 12 },
            { text: "yesterday", measure: 1, start: 1, end: 1.9, line: 13 },
            { text: "came", measure: 4, start: 4.3, end: 4.8, line: 13 },
            { text: "suddenly", measure: 1, start: 1, end: 1.9, line: 14 },
            { text: "Why she", measure: 1, start: 1, end: 1.5, line: 15 },
            { text: "had to go,", measure: 2, start: 2, end: 2.8, line: 16 },
            { text: "I don't", measure: 3, start: 3.9, end: 4.5, line: 16 },
            { text: "know,", measure: 1, start: 1, end: 1.5, line: 17 },
            { text: "she wouldn't", measure: 2, start: 2.2, end: 3.2, line: 17 },
            { text: "say", measure: 1, start: 1, end: 1.5, line: 18 },
            { text: "I", measure: 1, start: 1.2, end: 1.3, line: 19 },
            { text: "said", measure: 3, start: 3.8, end: 4.2, line: 19 },
            { text: "something wrong,", measure: 1, start: 1.8, end: 3.1, line: 20 },
            { text: "now I", measure: 3, start: 3.9, end: 4.5, line: 20 },
            { text: "long for yester", measure: 1, start: 1, end: 2.2, line: 21 },
            { text: "day", measure: 1, start: 1, end: 1.4, line: 22 },
        ]
    };

    const titleEl = document.getElementById('song-title');
    const tempoEl = document.getElementById('tempo');
    const timeSigEl = document.getElementById('time-signature');
    const container = document.getElementById('visualization-container');
    const toggleButton = document.getElementById('toggle-rectangles');

    // 1. Set Song Info
    titleEl.textContent = songData.title;
    tempoEl.textContent = songData.tempo;
    timeSigEl.textContent = songData.timeSignature;

    // 2. Create Timeline and Grid
    const totalBeats = songData.beatsPerMeasure * songData.totalMeasures;
    const timeline = document.createElement('div');
    timeline.className = 'timeline';

    for (let i = 1; i <= songData.totalMeasures; i++) {
        const measureEl = document.createElement('div');
        measureEl.style.flex = `1`;
        measureEl.style.borderLeft = '1px solid rgba(255, 255, 255, 0.4)';
        measureEl.style.paddingLeft = '10px';
        measureEl.textContent = i;
        measureEl.style.position = 'relative';

        for (let j = 1; j < songData.beatsPerMeasure; j++) {
            const subBeat = document.createElement('div');
            subBeat.style.position = 'absolute';
            subBeat.style.left = `${(j / songData.beatsPerMeasure) * 100}%`;
            subBeat.style.top = '-5px';
            subBeat.style.height = '5px';
            subBeat.style.width = '1px';
            subBeat.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
            measureEl.appendChild(subBeat);
        }
        timeline.appendChild(measureEl);
    }
    container.appendChild(timeline);


    // 3. Render Lyrics
    const lineSpacing = 25; // pixels between lines
    songData.lyrics.forEach(lyric => {
        const totalWidth = container.clientWidth - 40; //-40 for padding
        const measureWidth = totalWidth / songData.totalMeasures;
        const startOffset = (lyric.measure - 1) * measureWidth;
        const startPos = startOffset + ((lyric.start - 1) / songData.beatsPerMeasure) * measureWidth;
        const endPos = startOffset + ((lyric.end - 1) / songData.beatsPerMeasure) * measureWidth;
        const width = endPos - startPos;

        const row = document.createElement('div');
        row.className = 'lyric-row';
        row.style.top = `${40 + lyric.line * lineSpacing}px`;

        const bar = document.createElement('div');
        bar.className = 'lyric-bar';
        bar.style.left = `${startPos}px`;
        bar.style.width = `${width}px`;

        const text = document.createElement('span');
        text.className = 'lyric-text';
        text.textContent = lyric.text;
        text.style.left = `${startPos}px`;

        row.appendChild(bar);
        row.appendChild(text);
        container.appendChild(row);
    });

    // 4. Toggle functionality
    toggleButton.addEventListener('click', () => {
        container.classList.toggle('rectangles-hidden');
    });
});