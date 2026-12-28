import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vss676bmw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vss676bmw"/>`,
		"fallback": "vadivam:align-horizontal-distribute-center",
	});
}

export default Component;
