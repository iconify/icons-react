import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/akp1ykboc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="akp1ykboc"/>`,
		"fallback": "tabler:opposition",
	});
}

export default Component;
