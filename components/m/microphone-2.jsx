import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dby81cc8a.css';
import '../../css/v/vkyv0yewb.css';
import '../../css/q/qsn7t9b9q.css';
import '../../css/u/uvbcjj8is.css';
import '../../css/c/cu9zrmbzi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dby81cc8a"/><path class="vkyv0yewb"/><path class="qsn7t9b9q"/><path class="uvbcjj8is"/><path class="cu9zrmbzi"/></g>`,
		"fallback": "biskit:microphone-2",
	});
}

export default Component;
