import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/o/on5lzf3yu.css';
import '../../css/y/ynn_dnbgb.css';
import '../../css/j/j7afz8b8k.css';
import '../../css/y/yfhdoebis.css';
import '../../css/g/ghbp97bit.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG7s7WLeOW" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="on5lzf3yu"/></mask><mask id="SVGaXSidukv" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ynn_dnbgb"/></mask></defs><g mask="url(#SVGaXSidukv)"><g mask="url(#SVG7s7WLeOW)"><path class="j7afz8b8k"/></g></g><g mask="url(#SVGaXSidukv)"><path class="yfhdoebis"/></g><path class="ghbp97bit"/></g>`,
		"fallback": "kubai-duotone:golf-flag",
	});
}

export default Component;
