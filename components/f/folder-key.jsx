import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/ig50veboi.css';
import '../../css/s/swerv6_fg.css';
import '../../css/p/pwmc46b4w.css';
import '../../css/l/l-5ynh4hs.css';
import '../../css/a/ach2ftb_w.css';
import '../../css/h/heio-l4md.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ig50veboi wm-shadow"/><path class="swerv6_fg"/><path class="pwmc46b4w"/><path class="l-5ynh4hs"/><path class="ach2ftb_w"/><path class="heio-l4md"/></g>`,
		"fallback": "withicons-retro:folder-key",
	});
}

export default Component;
