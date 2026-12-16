import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/to5b9fbto.css';
import '../../css/d/d89ztkj5t.css';
import '../../css/y/ytpuebc3o.css';
import '../../css/a/acbijeb1v.css';
import '../../css/h/ha6svnbnu.css';
import '../../css/p/p6bxvwb-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="to5b9fbto wm-shadow"/><path class="d89ztkj5t wm-shadow"/><path class="ytpuebc3o"/><path class="acbijeb1v"/><path class="ha6svnbnu"/><path class="p6bxvwb-m wm-s"/></g>`,
		"fallback": "withicons-brutal:git-cherry-pick",
	});
}

export default Component;
