import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cbrnn3pnr.css';
import '../../css/g/gstbv67ds.css';

const viewBox = {"width":359.39,"height":173.84,"left":0.54,"top":5.5};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cbrnn3pnr"/><path class="gstbv67ds"/>`,
		"fallback": "thesvg-color:pwc",
	});
}

export default Component;
