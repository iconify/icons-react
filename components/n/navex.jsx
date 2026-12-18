import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h35-u8b3h.css';
import '../../css/s/s196xsb7z.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h35-u8b3h"/><path class="s196xsb7z"/>`,
		"fallback": "selfhst:navex",
	});
}

export default Component;
