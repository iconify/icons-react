import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dp9zf7nak.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dp9zf7nak"/>`,
		"fallback": "pinhead:barred-fence",
	});
}

export default Component;
