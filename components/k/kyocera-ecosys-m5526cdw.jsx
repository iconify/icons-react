import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r4qqn8bah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r4qqn8bah"/>`,
		"fallback": "cbi:kyocera-ecosys-m5526cdw",
	});
}

export default Component;
