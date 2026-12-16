import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s0z2s_gib.css';
import '../../css/b/bhudab6od.css';
import '../../css/s/sg4selbes.css';
import '../../css/q/qa__89b5h.css';
import '../../css/t/t2wcmcb_r.css';
import '../../css/s/s_nvuqbyt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s0z2s_gib wm-k"/><path class="bhudab6od wm-k"/><path class="sg4selbes wm-k"/><path class="qa__89b5h wm-a"/><path class="t2wcmcb_r wm-a"/><path class="s_nvuqbyt wm-a"/>`,
		"fallback": "withicons-bauhaus:chinese-knot",
	});
}

export default Component;
