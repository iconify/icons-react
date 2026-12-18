import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/n/nml20g3cj.css';
import '../../css/f/f4st27b1w.css';
import '../../css/q/q6s9lzb4m.css';
import '../../css/a/ago73wetx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="nml20g3cj"/><path class="f4st27b1w"/><path class="q6s9lzb4m"/></g><path class="ago73wetx"/>`,
		"fallback": "pikaicons:music-beam-note-contrast",
	});
}

export default Component;
