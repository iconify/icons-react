import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/l/lcgbj077i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-rt0smax"/><path class="lcgbj077i"/><line x1="8.25" x2="8.25" y1="13" y2="16"/><line x1="10.75" x2="10.75" y1="10.5" y2="18.5"/><line x1="13.25" x2="13.25" y1="12" y2="17"/><line x1="15.75" x2="15.75" y1="13.5" y2="15.5"/></g>`,
		"fallback": "nodo:file-flac",
	});
}

export default Component;
