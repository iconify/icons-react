import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aucjzrt4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aucjzrt4k"/>`,
		"fallback": "tabler:layout-rows-filled",
	});
}

export default Component;
