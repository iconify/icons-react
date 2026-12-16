import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/w/wzh0ixbqb.css';
import '../../css/m/mb8gb_27u.css';
import '../../css/p/pu_kvwbra.css';
import '../../css/g/ga1q7uyul.css';
import '../../css/u/ulyr4uqzr.css';
import '../../css/i/is550bbtp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="wm-shadow wzh0ixbqb"/><path class="mb8gb_27u"/><path class="pu_kvwbra"/><path class="ga1q7uyul"/><path class="ulyr4uqzr wm-shine"/><path class="is550bbtp wm-deco"/></g>`,
		"fallback": "withicons-sticker:grid-3x3",
	});
}

export default Component;
