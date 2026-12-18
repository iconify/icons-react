import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mmrrwwbft.css';
import '../../css/x/xe7cy4b4f.css';
import '../../css/g/g_5rxpbif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="mmrrwwbft"/><path class="xe7cy4b4f"/><line x1="9.5" x2="20.5" y1="8" y2="5"/><path class="g_5rxpbif"/></g>`,
		"fallback": "nodo:staple-gun",
	});
}

export default Component;
