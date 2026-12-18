import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/f/fzpfdxbxc.css';
import '../../css/x/x8h3dgm6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><line x1="15.25" x2="8.75" y1="8.75" y2="15.25"/><circle class="fzpfdxbxc"/><circle class="x8h3dgm6w"/></g>`,
		"fallback": "nodo:loan",
	});
}

export default Component;
