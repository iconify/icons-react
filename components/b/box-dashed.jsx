import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tzoqrxbzs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tzoqrxbzs"/>`,
		"fallback": "vadivam:box-dashed",
	});
}

export default Component;
