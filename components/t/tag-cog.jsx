import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r52xgekfj.css';
import '../../css/t/t239twg4w.css';
import '../../css/l/le5satbnh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r52xgekfj"/><circle class="t239twg4w"/><circle class="le5satbnh"/></g>`,
		"fallback": "lucide:tag-cog",
	});
}

export default Component;
