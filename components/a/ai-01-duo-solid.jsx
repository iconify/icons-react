import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/g/gmy46yozp.css';
import '../../css/r/rzc1s3bqg.css';
import '../../css/x/xc4afsmlv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="gmy46yozp"/><path class="rzc1s3bqg"/></g><path class="xc4afsmlv"/>`,
		"fallback": "pikaicons:ai-01-duo-solid",
	});
}

export default Component;
