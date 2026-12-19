import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/csg3idfaz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="csg3idfaz"/>`,
		"fallback": "qingicon:lamp-pendant",
	});
}

export default Component;
