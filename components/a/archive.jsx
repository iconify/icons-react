import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ek7gzfbkj.css';
import '../../css/o/o2s5kob4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ek7gzfbkj"/><path class="o2s5kob4z"/><line x1="10" x2="14" y1="12.5" y2="12.5"/></g>`,
		"fallback": "nodo:archive",
	});
}

export default Component;
