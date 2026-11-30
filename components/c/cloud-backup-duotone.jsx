import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y9kvcobdg.css';
import '../../css/p/pivljsfnt.css';
import '../../css/h/h_wxr0mdx.css';
import '../../css/x/xvfi1kb6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="y9kvcobdg"/><path class="pivljsfnt"/><path class="h_wxr0mdx"/><path class="xvfi1kb6k"/></g>`,
		"fallback": "kineticons:cloud-backup-duotone",
	});
}

export default Component;
