import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cb-ch558w.css';
import '../../css/g/gofck-bif.css';
import '../../css/c/cuwbmqpep.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cb-ch558w"/><path class="gofck-bif"/><path class="cuwbmqpep"/></g>`,
		"fallback": "fmicon:more-2-outline",
	});
}

export default Component;
