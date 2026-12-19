import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i05fr3bcw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i05fr3bcw"/>`,
		"fallback": "qingicon:square-corner-chevron-up-right",
	});
}

export default Component;
