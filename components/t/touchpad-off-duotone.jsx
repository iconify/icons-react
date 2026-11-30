import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jkj5y8biz.css';
import '../../css/c/cwa7i9lrs.css';
import '../../css/a/aedu9iz7q.css';
import '../../css/l/lemwrbc1b.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/u/ufepvvntv.css';
import '../../css/g/gwczzfe6q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jkj5y8biz"/><path class="cwa7i9lrs"/><path class="aedu9iz7q"/><path class="lemwrbc1b"/><path class="sxs-rfblv"/><path class="ufepvvntv"/><path class="gwczzfe6q"/></g>`,
		"fallback": "kineticons:touchpad-off-duotone",
	});
}

export default Component;
