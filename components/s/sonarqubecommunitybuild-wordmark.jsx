import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aisj_acap.css';
import '../../css/m/mwm0_g2qv.css';
import '../../css/u/ufpv1kz3q.css';
import '../../css/a/agk8wicok.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aisj_acap"/><path class="mwm0_g2qv"/><path class="ufpv1kz3q"/><path class="agk8wicok"/>`,
		"fallback": "devicon:sonarqubecommunitybuild-wordmark",
	});
}

export default Component;
