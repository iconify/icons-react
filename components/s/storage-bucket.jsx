import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bedz4cblk.css';
import '../../css/w/w91pjcb-z.css';
import '../../css/g/gmpt2lbtv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bedz4cblk"/><path class="w91pjcb-z"/><path class="gmpt2lbtv"/></g>`,
		"fallback": "nodo:storage-bucket",
	});
}

export default Component;
