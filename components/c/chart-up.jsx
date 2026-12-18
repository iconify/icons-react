import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/tjbv8tbin.css';
import '../../css/b/bu76gabzf.css';
import '../../css/d/dy058gbom.css';
import '../../css/m/mq28bib6e.css';
import '../../css/f/fr13kdmmk.css';
import '../../css/s/sul8xtbfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="tjbv8tbin"/><path class="bu76gabzf"/><path class="dy058gbom"/><path class="mq28bib6e"/><path class="fr13kdmmk"/><path class="sul8xtbfm"/></g>`,
		"fallback": "biskit:chart-up",
	});
}

export default Component;
