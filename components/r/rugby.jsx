import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g8mmp5bpa.css';
import '../../css/x/xs1erk_ce.css';
import '../../css/y/yctb8zb8r.css';
import '../../css/g/gig82ubot.css';
import '../../css/g/g73nhnbiv.css';
import '../../css/y/y4f9hgmua.css';
import '../../css/a/a7xw3bcee.css';
import '../../css/o/owzhv2crm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g8mmp5bpa wm-shadow"/><path class="wm-k xs1erk_ce"/><path class="wm-k yctb8zb8r"/><path class="gig82ubot wm-k"/><path class="g73nhnbiv wm-k"/><path class="wm-shine y4f9hgmua"/><path class="a7xw3bcee wm-k"/><path class="owzhv2crm wm-a"/>`,
		"fallback": "withicons-plush:rugby",
	});
}

export default Component;
