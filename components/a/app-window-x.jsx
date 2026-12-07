import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/curou_bcy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="curou_bcy"/>`,
		"fallback": "vadivam:app-window-x",
	});
}

export default Component;
