import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kn-jqb_kq.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kn-jqb_kq"/>`,
		"fallback": "pullo:globe-simple-pin",
	});
}

export default Component;
