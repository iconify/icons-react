import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/j/j4fs14bkv.css';
import '../../css/a/az2h8kbtf.css';
import '../../css/x/xu6ugfz1d.css';
import '../../css/y/ytf4nhgqt.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="j4fs14bkv"/><path class="az2h8kbtf wm-shine"/><path class="wm-k xu6ugfz1d"/><path class="wm-a ytf4nhgqt"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:croissant",
	});
}

export default Component;
