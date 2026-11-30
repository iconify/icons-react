import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/x/x4lmbll8n.css';
import '../../css/r/r-x9gn0zl.css';
import '../../css/x/xe-4fwb6x.css';
import '../../css/t/tfs1v9b-h.css';
import '../../css/v/vum1eeg_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="x4lmbll8n"/><path class="r-x9gn0zl"/><path class="xe-4fwb6x"/><path class="tfs1v9b-h"/><path class="vum1eeg_g"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:square-scissors-duotone",
	});
}

export default Component;
