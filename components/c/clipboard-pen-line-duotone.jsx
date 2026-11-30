import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sr_5mg6uz.css';
import '../../css/t/to9rd8bqg.css';
import '../../css/s/s820mbb7w.css';
import '../../css/v/vbfoi-bij.css';
import '../../css/c/cuymrbcbu.css';
import '../../css/o/o648647cb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="sr_5mg6uz"/><path class="to9rd8bqg"/><path class="s820mbb7w"/><path class="to9rd8bqg"/><path class="vbfoi-bij"/><path class="cuymrbcbu"/><path class="o648647cb"/><path class="s820mbb7w"/></g>`,
		"fallback": "kineticons:clipboard-pen-line-duotone",
	});
}

export default Component;
