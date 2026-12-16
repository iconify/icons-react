import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hqkg_6btq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hqkg_6btq"/>`,
		"fallback": "meteor-icons:barcode",
	});
}

export default Component;
