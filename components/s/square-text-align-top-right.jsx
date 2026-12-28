import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gu5f5v_ls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gu5f5v_ls"/>`,
		"fallback": "vadivam:square-text-align-top-right",
	});
}

export default Component;
