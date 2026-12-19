import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ui3zn1a5i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ui3zn1a5i"/>`,
		"fallback": "qingicon:settings-6",
	});
}

export default Component;
