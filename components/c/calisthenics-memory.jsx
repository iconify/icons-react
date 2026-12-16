import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.e00rrk7on {
  cx: 18.28px;
  cy: 12.002px;
  r: 3.307px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.us4sgzu8q {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m27.072 34.742l1.916-2.532l-4.19-3.415l4.84 12.655a1.51 1.51 0 0 1-2.771 1.194l-6.348-13.19l-3.357-8.017l-2.456 2.656l3.052 1.902a1.144 1.144 0 1 1-1.3 1.88l-4.135-3.162a1.25 1.25 0 0 1-.172-1.828l2.683-2.995a10.6 10.6 0 0 1 3.752-2.682l3.866-1.638c.78-.33 1.517-.753 2.196-1.26l2.014-1.5a2.42 2.42 0 0 0 .973-1.94V5.978a1.478 1.478 0 0 1 2.957 0v5.36a4.1 4.1 0 0 1-1.426 3.109l-3.636 3.131l2.255 8.018l4.622 4.78a1.93 1.93 0 0 1 .108 2.561L28.34 38.06");
}

.vgou1pbhm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M37.404 6.802h-6.815m-2.955 0H10.596");
}
</style><path class="us4sgzu8q"/><circle class="e00rrk7on"/><path class="vgou1pbhm"/>`,
		"fallback": "arcticons:calisthenics-memory",
	});
}

export default Component;
