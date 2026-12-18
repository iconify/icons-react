import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/li_kcubsq.css';
import '../../css/j/joho3bdiv.css';
import '../../css/p/pwc846ben.css';
import '../../css/f/frj8n_8kd.css';
import '../../css/f/frxp-e1qd.css';
import '../../css/b/bajixkbxa.css';
import '../../css/j/js3ycpb_t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="li_kcubsq"/><path class="joho3bdiv"/><path class="pwc846ben"/><path class="frj8n_8kd"/><path class="frxp-e1qd"/><path class="bajixkbxa"/><path class="js3ycpb_t"/>`,
		"fallback": "pikaicons:threads",
	});
}

export default Component;
