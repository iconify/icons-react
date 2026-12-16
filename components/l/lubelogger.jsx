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
		"content": `<style>.afp8w3bho {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m10.445 31.747l-3.12 5.405l3.389 3.389l5.404-3.12M10.445 16.25l-3.12-5.405l3.389-3.389l5.404 3.12m15.687 27.031l5.405 3.12l3.389-3.389l-3.12-5.405m-9.599 7.036a15.5 15.5 0 0 0 3.738-1.549M24.164 13l-7 22h10");
}

.am1ecvbuq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.444 31.75a15.5 15.5 0 0 1-1.549-3.738");
}

.vf7qw9c2c {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.164 13h6.409l-5.41 17h3.592l-1.591 5");
}

.xvr5dgg5z {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19.856 9.028L21.47 3h4.793l1.615 6.028M8.896 28.012a15.5 15.5 0 0 0 1.549 3.738m9.411 7.222L21.47 45h4.793l1.615-6.028M8.896 28.012l-6.028-1.615v-4.793l6.028-1.615m30.208 8.023l6.028-1.615v-4.793l-6.028-1.615m-7.486-9.416l5.405-3.12l3.389 3.389l-3.12 5.404m-5.674-5.673a15.5 15.5 0 0 0-3.738-1.548m10.96 10.96a15.5 15.5 0 0 0-1.549-3.738m.001 15.5a15.5 15.5 0 0 0 1.548-3.738M16.118 10.576a15.5 15.5 0 0 1 3.738-1.548m-3.738 28.396a15.5 15.5 0 0 0 3.738 1.548M8.896 19.988a15.5 15.5 0 0 1 1.549-3.738");
}
</style><path class="xvr5dgg5z"/><path class="am1ecvbuq"/><path class="afp8w3bho"/><path class="vf7qw9c2c"/>`,
		"fallback": "arcticons:lubelogger",
	});
}

export default Component;
