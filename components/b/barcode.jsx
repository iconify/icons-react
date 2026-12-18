import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vf1rqeg4d.css';
import '../../css/p/pb8b9ebbo.css';
import '../../css/j/jputvaczj.css';
import '../../css/i/if9ep4pux.css';
import '../../css/v/vk9fntbcm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vf1rqeg4d"/><path class="pb8b9ebbo"/><path class="jputvaczj"/><path class="if9ep4pux"/><path class="vk9fntbcm"/></g>`,
		"fallback": "kubai-line:barcode",
	});
}

export default Component;
