import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fkylwvbbw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fkylwvbbw"/>`,
		"fallback": "vadivam:square-text-align-bottom-right",
	});
}

export default Component;
