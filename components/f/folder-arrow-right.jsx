import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xox0s3b9l.css';
import '../../css/l/l3u3516vu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xox0s3b9l"/><path class="l3u3516vu"/></g>`,
		"fallback": "tabler:folder-arrow-right",
	});
}

export default Component;
