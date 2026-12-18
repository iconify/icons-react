import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ozjce3ydu.css';
import '../../css/g/gkypcoxmf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ozjce3ydu"/><path class="gkypcoxmf"/>`,
		"fallback": "pikaicons:star-duo-stroke",
	});
}

export default Component;
