import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/blt00tb_l.css';
import '../../css/z/z6cnyactl.css';
import '../../css/y/yaihjdbys.css';
import '../../css/k/k20nbmbav.css';
import '../../css/l/l41appl6v.css';
import '../../css/h/h7mgk4buo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="blt00tb_l wm-k"/><path class="wm-deco z6cnyactl"/><path class="wm-k yaihjdbys"/><path class="k20nbmbav wm-k"/><path class="l41appl6v wm-shadow"/><path class="h7mgk4buo wm-shine"/></g>`,
		"fallback": "withicons-valentine:file-badge",
	});
}

export default Component;
