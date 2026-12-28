import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/it_8ufy5d.css';

const viewBox = {"width":207,"height":207};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="it_8ufy5d"/>`,
		"fallback": "thesvg:antigravity-google",
	});
}

export default Component;
