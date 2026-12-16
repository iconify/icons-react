import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/s3yq-ubrp.css';
import '../../css/r/rpwwxfece.css';
import '../../css/v/vanulsagg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="s3yq-ubrp"/><path class="rpwwxfece"/><path class="vanulsagg"/></g>`,
		"fallback": "withicons-bauhaus:badge-help",
	});
}

export default Component;
