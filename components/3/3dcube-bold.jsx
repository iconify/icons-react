import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gqw3n3b-d.css';
import '../../css/b/b1kqu9bdo.css';
import '../../css/b/b5hgoib7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gqw3n3b-d"/><path class="b1kqu9bdo"/><path class="b5hgoib7a"/></g>`,
		"fallback": "fmicon:3dcube-bold",
	});
}

export default Component;
