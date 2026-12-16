import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/h/h-g771b3s.css';
import '../../css/m/mif185bfu.css';
import '../../css/q/qmauy_88m.css';
import '../../css/b/bhh1egb6a.css';
import '../../css/v/va8r6-b-u.css';
import '../../css/b/bmyz9tb7o.css';
import '../../css/v/vmoli-bpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="h-g771b3s wm-deco"/><path class="mif185bfu wm-deco"/><path class="qmauy_88m wm-deco"/><path class="bhh1egb6a wm-k"/><path class="va8r6-b-u wm-a"/><path class="bmyz9tb7o wm-k"/><path class="vmoli-bpo wm-a"/></g>`,
		"fallback": "withicons:folder-output-blueprint",
	});
}

export default Component;
