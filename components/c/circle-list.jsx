import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xzu5ncbmu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xzu5ncbmu"/>`,
		"fallback": "vadivam:circle-list",
	});
}

export default Component;
