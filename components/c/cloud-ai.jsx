import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/a/atbgsrb5z.css';
import '../../css/b/bvccs1b7a.css';
import '../../css/q/q_8zq0bfe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="atbgsrb5z"/><path class="bvccs1b7a"/><path class="q_8zq0bfe"/></g>`,
		"fallback": "biskit:cloud-ai",
	});
}

export default Component;
