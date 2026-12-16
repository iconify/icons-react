import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/o/oto7iqo1e.css';
import '../../css/s/s03-uzbqi.css';
import '../../css/v/ve67r-b0u.css';
import '../../css/n/nu__k4baf.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="oto7iqo1e"/><path class="s03-uzbqi wm-shine"/><path class="ve67r-b0u wm-k"/><path class="nu__k4baf wm-a"/><path class="i49wp7b0m wm-deco"/></g>`,
		"fallback": "withicons-kawaii:shopping-basket",
	});
}

export default Component;
