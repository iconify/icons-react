import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gv1mkybws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gv1mkybws"/>`,
		"fallback": "meteor-icons:openai",
	});
}

export default Component;
