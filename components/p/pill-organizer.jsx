import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_6yerdir.css';
import '../../css/r/rzyzgqcqn.css';
import '../../css/v/va-feogcq.css';
import '../../css/h/hzts-rb0q.css';
import '../../css/g/gvsr50b4w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="h_6yerdir"/><circle class="rzyzgqcqn"/><path class="va-feogcq"/><circle class="hzts-rb0q"/><path class="gvsr50b4w"/></g>`,
		"fallback": "nodo:pill-organizer",
	});
}

export default Component;
