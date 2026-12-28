import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sj-wg2b1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sj-wg2b1j"/>`,
		"fallback": "vadivam:user-search",
	});
}

export default Component;
