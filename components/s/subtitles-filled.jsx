import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mq_6txbis.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mq_6txbis"/>`,
		"fallback": "tabler:subtitles-filled",
	});
}

export default Component;
