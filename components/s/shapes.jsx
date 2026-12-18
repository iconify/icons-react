import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rfj7njbzp.css';
import '../../css/g/gt69hobsi.css';
import '../../css/y/ys8zvrbek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rfj7njbzp"/><path class="gt69hobsi"/><path class="ys8zvrbek"/></g>`,
		"fallback": "biskit:shapes",
	});
}

export default Component;
