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
		"content": `<style>.g2wj9jbhp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 5.5h29c2.216 0 4 1.784 4 4v29c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4");
}

.go7y6jaos {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.083 21.483a4.604 4.604 0 0 1-4.604 4.604a4.604 4.604 0 0 1-4.603-4.604a4.604 4.604 0 0 1 4.603-4.603a4.604 4.604 0 0 1 4.604 4.603M23.596 33.54v-4.632h1.453c.822 0 1.489.696 1.489 1.555c0 .86-.667 1.556-1.489 1.556h-1.453m11.142.352v1.563c0 .64-.497 1.158-1.11 1.158c-.307 0-.584-.13-.785-.34");
}

.l01g8ccjg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M34.738 30.46v1.911c0 .64-.497 1.158-1.11 1.158s-1.11-.519-1.11-1.158v-1.91m-2.043 1.91c0 .64-.497 1.158-1.11 1.158s-1.11-.519-1.11-1.158v-.753c0-.64.496-1.158 1.11-1.158c.613 0 1.11.519 1.11 1.158m0 1.911V30.46");
}

.rvrky5kgz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.63 12.908v9.235h4.653m-20.382 1.458c.57.738 1.286 1.012 2.282 1.012h1.377a2.313 2.313 0 0 0 2.321-2.304v-.01a2.313 2.313 0 0 0-2.32-2.303h-1.52a2.315 2.315 0 0 1-2.324-2.307a2.32 2.32 0 0 1 2.329-2.31h1.37c.995 0 1.71.274 2.281 1.011");
}
</style><path class="g2wj9jbhp"/><path class="rvrky5kgz"/><path class="go7y6jaos"/><path class="l01g8ccjg"/>`,
		"fallback": "arcticons:sol-pay",
	});
}

export default Component;
