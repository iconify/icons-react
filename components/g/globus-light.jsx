import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rv708ewtz.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rv708ewtz"/>`,
		"fallback": "selfhst:globus-light",
	});
}

export default Component;
